import 'package:flutter_bloc/flutter_bloc.dart';
import 'academic_event.dart';
import 'academic_state.dart';
import '../../../domain/repositories/academic_repository.dart';

class AcademicBloc extends Bloc<AcademicEvent, AcademicState> {
  final AcademicRepository repository;

  AcademicBloc({required this.repository}) : super(AcademicInitial()) {
    on<FetchStagesRequested>(_onFetchStagesRequested);
    on<FetchSubjectsRequested>(_onFetchSubjectsRequested);
  }

  Future<void> _onFetchStagesRequested(
    FetchStagesRequested event,
    Emitter<AcademicState> emit,
  ) async {
    emit(AcademicLoading());
    try {
      final stages = await repository.getStages();
      emit(StagesLoaded(stages: stages));
    } catch (e) {
      emit(AcademicError(errorMessage: e.toString().replaceAll('Exception: ', '')));
    }
  }

  Future<void> _onFetchSubjectsRequested(
    FetchSubjectsRequested event,
    Emitter<AcademicState> emit,
  ) async {
    emit(AcademicLoading());
    try {
      final subjects = await repository.getSubjects(gradeId: event.gradeId);
      emit(SubjectsLoaded(subjects: subjects));
    } catch (e) {
      emit(AcademicError(errorMessage: e.toString().replaceAll('Exception: ', '')));
    }
  }
}
